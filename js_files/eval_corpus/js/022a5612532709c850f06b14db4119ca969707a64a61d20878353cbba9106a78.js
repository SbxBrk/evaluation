
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v5 = 0;
FuzzerInjectionPoint(6);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
        function F6(a8, a9, a10) {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v5++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return [f2,"minor",v5];
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);