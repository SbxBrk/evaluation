
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [f0,f0];
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        const v5 = {

            __proto__: v1,

            valueOf() {
FuzzerInjectionPoint(7);
                const t0 = "dNd";
FuzzerInjectionPoint(8);
                t0[2699094064] -= v1;
FuzzerInjectionPoint(9);
                return f0;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        v5.valueOf();
FuzzerInjectionPoint(13);
        return v5;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v7;
FuzzerInjectionPoint(16);
    try { v7 = f2(); } catch (e) {}
FuzzerInjectionPoint(17);
    const t16 = v7?.constructor;
FuzzerInjectionPoint(18);
    new t16();
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = f0();
FuzzerInjectionPoint(22);
t20();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();