
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        (() => {
FuzzerInjectionPoint(4);
            i6 !== i6;
FuzzerInjectionPoint(5);
            const v8 = i5 !== i5;
FuzzerInjectionPoint(6);
            v8 && v8;
FuzzerInjectionPoint(7);
            return i5;
FuzzerInjectionPoint(8);
        })();

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function F14(a16, a17, a18) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let v19;
FuzzerInjectionPoint(15);
    try { v19 = F14(); } catch (e) {}
FuzzerInjectionPoint(16);
    v19 ?? v19;
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0(), f0);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();