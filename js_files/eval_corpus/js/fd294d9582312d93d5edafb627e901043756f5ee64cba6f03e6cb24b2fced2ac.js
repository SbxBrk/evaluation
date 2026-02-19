
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v5 = [];
FuzzerInjectionPoint(4);
        try { v5.forEach(a2); } catch (e) {}
FuzzerInjectionPoint(5);
        const v9 = {

            valueOf() {
FuzzerInjectionPoint(7);
                const t0 = "dNd";
FuzzerInjectionPoint(8);
                t0[2699094064] -= v5;
FuzzerInjectionPoint(9);
                return this;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v9;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v10 = f4();
FuzzerInjectionPoint(15);
    v10.valueOf(v10, f0);
FuzzerInjectionPoint(16);
    return Map.prototype;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v14 = f0();
FuzzerInjectionPoint(19);
f0(f0, f0, v14);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v14, f0, v14);