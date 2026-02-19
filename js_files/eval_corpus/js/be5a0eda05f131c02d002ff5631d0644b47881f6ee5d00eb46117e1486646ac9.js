
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = v2 % v2;
FuzzerInjectionPoint(4);
    function F4(a6, a7) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        this.g = a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = new F4(64);
FuzzerInjectionPoint(9);
    v8.g;
FuzzerInjectionPoint(10);
    new F4(v3);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f1();
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);