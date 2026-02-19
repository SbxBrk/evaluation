
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912];
FuzzerInjectionPoint(2);
let v1 = 2.2250738585072014e-308;
FuzzerInjectionPoint(3);
v1 **= v1;
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        v1 = v3;
FuzzerInjectionPoint(7);
        const v7 = {

            valueOf() {
FuzzerInjectionPoint(9);
                return v0["toSpliced"](v3);
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();