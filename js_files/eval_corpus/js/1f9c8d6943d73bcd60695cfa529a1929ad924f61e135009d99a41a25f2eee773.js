
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        delete v2[4];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F3();
FuzzerInjectionPoint(8);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
        !(!v2[v11]) || v2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return F3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);