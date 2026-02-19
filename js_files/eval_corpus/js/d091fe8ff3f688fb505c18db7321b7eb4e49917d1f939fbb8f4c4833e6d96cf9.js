
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        49510n <= 49510n;
FuzzerInjectionPoint(5);
        v2++;
FuzzerInjectionPoint(6);
    } while ((() => {
FuzzerInjectionPoint(7);
            const v6 = v2 < 3;
FuzzerInjectionPoint(8);
            v6 && v6;
FuzzerInjectionPoint(9);
            return v6;
FuzzerInjectionPoint(10);
        })())
FuzzerInjectionPoint(11);
    class C8 {

    }
FuzzerInjectionPoint(13);
    try { C8.call(); } catch (e) {}
FuzzerInjectionPoint(14);
    with (Symbol) {
FuzzerInjectionPoint(15);
        typeof C8;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();