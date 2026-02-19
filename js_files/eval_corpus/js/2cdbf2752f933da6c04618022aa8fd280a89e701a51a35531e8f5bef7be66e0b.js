
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;
FuzzerInjectionPoint(2);
for ((() => {
FuzzerInjectionPoint(3);
        function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    })();

    v0--;

    ) {
FuzzerInjectionPoint(9);
    try { v0(v0, v0, v0, v0); } catch (e) {}
FuzzerInjectionPoint(10);
}