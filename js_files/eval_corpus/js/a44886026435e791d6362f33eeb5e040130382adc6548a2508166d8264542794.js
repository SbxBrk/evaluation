
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = [-1081297551];
FuzzerInjectionPoint(4);
    const v7 = new Int16Array(this, a3, a4);
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
        Array(7).concat(v6);
FuzzerInjectionPoint(7);
        v6.__proto__ = v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1(7, F1);
FuzzerInjectionPoint(11);