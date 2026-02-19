
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [-226385.0575558031,966138.5165299489,2.220446049250313e-16,186.98172740097766,-2.6741623747933634,360.5219311105077,2.814481889966999e+307];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f9(a10) {
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(arguments, 1, { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(12);
    arguments[1073741825] = arguments;
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(C1, C1, C1, 1684, v2);