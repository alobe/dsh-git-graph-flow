// Sample macOS counters for the specified DSH desktop process and its direct DSH helpers.
// Caller selects the PID. No app data, window contents or process arguments are read.
#include <libproc.h>
#include <sys/resource.h>
#include <sys/time.h>
#include <unistd.h>
#include <mach/mach_time.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static mach_timebase_info_data_t clock_units;
static const char prefix[] = "/Applications/DeepSeek Harness.app/Contents/";
static long long stamp(void) {
    struct timeval now;
    gettimeofday(&now, NULL);
    return (long long)now.tv_sec * 1000 + now.tv_usec / 1000;
}
static int sample(int pid, int root, long long time) {
    char path[PROC_PIDPATHINFO_MAXSIZE];
    struct rusage_info_v6 u = {0};
    if (proc_pidpath(pid, path, sizeof(path)) <= 0 || strncmp(path, prefix, sizeof(prefix)-1)) return 0;
    if (proc_pid_rusage(pid, RUSAGE_INFO_V6, (rusage_info_t*)&u)) return 0;
    const char *role = root ? "desktop" : strstr(path, "(Renderer)") ? "renderer" :
        strstr(path, "Frameworks/") ? "helper" : "runtime";
    printf("%lld,%d,%s,%llu,%llu,%llu\n", time,pid,role,(unsigned long long)u.ri_phys_footprint,
        (unsigned long long)((u.ri_user_time + u.ri_system_time) * (double)clock_units.numer / clock_units.denom), (unsigned long long)u.ri_energy_nj);
    return 1;
}
int main(int argc, char **argv) {
    if (argc!=3 || atoi(argv[1])<=1 || atoi(argv[2])<1) {
        fprintf(stderr, "usage: desktop-macos <DSH main PID> <seconds>\n");
        return 1;
    }
    mach_timebase_info(&clock_units);
    int root=atoi(argv[1]), pids[256];
    long long end=stamp()+1000LL*atoi(argv[2]);
    puts("epoch_ms,pid,role,phys_bytes,cpu_ns,energy_nj");
    while (stamp()<end) {
        long long now=stamp();
        if (!sample(root,1,now)) return 2;
        int count=proc_listchildpids(root,pids,sizeof(pids));
        for(int i=0;i<count && i<256;i++) sample(pids[i],0,now);
        fflush(stdout);
        usleep(100000);
    }
    return 0;
}
