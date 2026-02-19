
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v6 = 3.0;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        -663532.7850352083 >>> Math.max(-663532.7850352083 >>> -663532.7850352083, -v6);
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f8();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
for (let i18 = 0, i19 = 2; i19; --i19) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v25 = new F0();
FuzzerInjectionPoint(15);
const v26 = new F0(v25, F0, v25, v25);
FuzzerInjectionPoint(16);
new F0(v26, v25, F0, v26);
FuzzerInjectionPoint(17);