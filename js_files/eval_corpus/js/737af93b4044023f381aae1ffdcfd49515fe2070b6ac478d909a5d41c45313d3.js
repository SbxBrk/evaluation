
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 50; v3++) {
FuzzerInjectionPoint(3);
    const v6 = {

        valueOf() {
FuzzerInjectionPoint(5);
            let v5;
FuzzerInjectionPoint(6);
            try { v5 = this.reverse(); } catch (e) {}
FuzzerInjectionPoint(7);
            return v5;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v6.valueOf(v6, v1, 64, v6, v6, 64, 2572, v6);
FuzzerInjectionPoint(11);
}