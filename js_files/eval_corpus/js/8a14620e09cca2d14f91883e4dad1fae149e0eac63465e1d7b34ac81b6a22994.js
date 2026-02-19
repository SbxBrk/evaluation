
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = "shift";
FuzzerInjectionPoint(4);
v1 = t0("shift", "shift", "shift", "shift", "shift");
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
const v2 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(7);
const v3 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v3, "g", { configurable: true, get: f4, set: v1 });
FuzzerInjectionPoint(12);
const v12 = {

    m(a6, a7, a8) {
FuzzerInjectionPoint(14);
        function f9() {
FuzzerInjectionPoint(15);
            return f4;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        function f10(a11) {
FuzzerInjectionPoint(18);
            return this;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        Object.defineProperty(a7, "g", { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(21);
        return this;
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
v12.m(v2, v3);