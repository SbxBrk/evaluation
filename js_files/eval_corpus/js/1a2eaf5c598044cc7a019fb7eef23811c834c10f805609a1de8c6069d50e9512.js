
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[\d-\d]*/dsiy;
FuzzerInjectionPoint(2);
const v17 = /9m\p{Script=Greek}/mdvsgi;
FuzzerInjectionPoint(3);
function f18() {
FuzzerInjectionPoint(4);
    class C20 {

    }
FuzzerInjectionPoint(6);
    C20[3] = C20;
FuzzerInjectionPoint(7);
    function f21() {
FuzzerInjectionPoint(8);
        let v22 = arguments;
FuzzerInjectionPoint(9);
        v22 /= v22;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f21(v17, Symbol);
FuzzerInjectionPoint(12);
    return -12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f18();
FuzzerInjectionPoint(15);
f18();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(17);
f18();