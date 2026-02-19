
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v1 = [1e-15,-1000000000.0,-8.163270460455202];
FuzzerInjectionPoint(4);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    function F2() {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    for (let v4 = 0; v4 < 25; v4++) {
FuzzerInjectionPoint(9);
        function f6() {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        try { F2(); } catch (e) {}
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v8 = f0 >> v1;
FuzzerInjectionPoint(14);
    v1--;
FuzzerInjectionPoint(15);
    v8--;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);