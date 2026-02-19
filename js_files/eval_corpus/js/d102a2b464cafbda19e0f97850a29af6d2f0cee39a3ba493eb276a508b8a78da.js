
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-226385.0575558031,966138.5165299489,2.220446049250313e-16,186.98172740097766,-2.6741623747933634,360.5219311105077,2.814481889966999e+307];
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return f7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f8(a9) {
FuzzerInjectionPoint(9);
        return a9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(arguments, 1, { configurable: true, enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(12);
    arguments[1] = arguments;
FuzzerInjectionPoint(13);
    arguments[2] = v1;
FuzzerInjectionPoint(14);
    return a5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(C0, C0, C0);
FuzzerInjectionPoint(17);
f2();