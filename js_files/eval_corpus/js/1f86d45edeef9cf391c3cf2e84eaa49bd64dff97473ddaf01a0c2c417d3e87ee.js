
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f9(a10, a11) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v14 = new Uint8Array(255);
FuzzerInjectionPoint(4);
v14.find(f9);
FuzzerInjectionPoint(5);
function f26() {
FuzzerInjectionPoint(6);
    return f26;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v38 = {

    get g() {
FuzzerInjectionPoint(10);
        class C31 {

            constructor(a33, a34) {
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        try {
FuzzerInjectionPoint(15);
        } catch(e35) {
FuzzerInjectionPoint(16);
            const t6 = e35.constructor;
FuzzerInjectionPoint(17);
            t6();
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return 64;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
%PrepareFunctionForOptimization(f26);
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(24);
f26();