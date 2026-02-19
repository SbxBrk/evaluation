
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 268435440;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    let v4 = 0;
FuzzerInjectionPoint(5);
    do {
FuzzerInjectionPoint(6);
        v0 = v4;
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            v3.m(v0, v3);
FuzzerInjectionPoint(9);
        } catch(e6) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v4++;
FuzzerInjectionPoint(12);
    } while (v4 < 9)
FuzzerInjectionPoint(13);
    for (const v11 in "toTimeString") {
FuzzerInjectionPoint(14);
        function F12(a14, a15, a16) {
FuzzerInjectionPoint(15);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        new F12();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
const v19 = f1(f1);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1(v19);
FuzzerInjectionPoint(25);