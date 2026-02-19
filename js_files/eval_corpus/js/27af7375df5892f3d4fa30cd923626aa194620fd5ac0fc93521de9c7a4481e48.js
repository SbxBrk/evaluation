
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    v2[7] = 6.832527073193283;
FuzzerInjectionPoint(4);
    const v3 = v2[5];
FuzzerInjectionPoint(5);
    const v5 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
    class C6 extends Set {

        [v5] = v5;

    }
FuzzerInjectionPoint(9);
    v3 ?? f1;
FuzzerInjectionPoint(10);
    return 6.832527073193283;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();