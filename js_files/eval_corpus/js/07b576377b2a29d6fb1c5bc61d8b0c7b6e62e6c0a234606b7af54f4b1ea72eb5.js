
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = 523273.5422769529;
FuzzerInjectionPoint(4);
v4 = t0(-9.216979489001712, -27507n, Date, Date, 523273.5422769529, 523273.5422769529, 523273.5422769529);
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
let v5 = 9007199254740990n;
FuzzerInjectionPoint(7);
const v6 = v5++;
FuzzerInjectionPoint(8);
function F7(a9, a10) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    const v11 = [27100,3260,5];
FuzzerInjectionPoint(11);
    function f12() {
FuzzerInjectionPoint(12);
        function f13(a14) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        v11 == f12;
FuzzerInjectionPoint(15);
        WeakSet.d = WeakSet;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    try { v11(); } catch (e) {}
FuzzerInjectionPoint(18);
    f12();
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(20);
    const v19 = f12();
FuzzerInjectionPoint(21);
    return;
FuzzerInjectionPoint(22);
    Object.defineProperty(v4, v19, { enumerable: true, value: v6 });
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F7(F7);
FuzzerInjectionPoint(25);
new F7();
FuzzerInjectionPoint(26);