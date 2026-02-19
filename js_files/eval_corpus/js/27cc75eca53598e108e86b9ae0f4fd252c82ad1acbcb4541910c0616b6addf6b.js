
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1804851780,4006,-65537,-1073741824,0,6491,-4294967297,-2,51468,128];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return this.console.trace();
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f2();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1.call(v0);
FuzzerInjectionPoint(9);