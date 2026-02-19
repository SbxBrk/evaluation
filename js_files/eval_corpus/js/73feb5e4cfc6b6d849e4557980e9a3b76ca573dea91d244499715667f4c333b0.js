
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 10;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [f0,f0];
FuzzerInjectionPoint(5);
v3.includes(v3, ([8,8,8]).concat(f0));
FuzzerInjectionPoint(6);
class C8 {

    static {
FuzzerInjectionPoint(8);
        eval("");
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
gc();