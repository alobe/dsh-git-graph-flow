// Read only the benchmark parent process. Does not require sudo or a system-wide profiler.
#include <libproc.h>
#include <stdio.h>
#include <sys/resource.h>
#include <unistd.h>
int main(void) {
    struct rusage_info_v6 usage = {0};
    if (proc_pid_rusage(getppid(), RUSAGE_INFO_V6, (rusage_info_t *)&usage)) {
        perror("proc_pid_rusage");
        return 1;
    }
    printf("%llu\n", (unsigned long long)usage.ri_energy_nj);
    return 0;
}
