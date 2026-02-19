
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    eval();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    gc({});
FuzzerInjectionPoint(10);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(11);
        function f15(a16, a17) {
FuzzerInjectionPoint(12);
            try {
FuzzerInjectionPoint(13);
                a17.indexOf();
FuzzerInjectionPoint(14);
            } catch(e19) {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f10();
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(22);
f10();