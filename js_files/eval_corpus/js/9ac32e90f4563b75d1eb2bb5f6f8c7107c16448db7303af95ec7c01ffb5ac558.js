
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(2);
const v1 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(3);
const v9 = {

    m(a3, a4, a5) {
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return v1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f7(a8) {
FuzzerInjectionPoint(9);
            return a8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(a4, "g", { enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(12);
        return v0;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v9.m(v0, v1);
FuzzerInjectionPoint(16);
({}).constructor.getOwnPropertyDescriptors(v1);