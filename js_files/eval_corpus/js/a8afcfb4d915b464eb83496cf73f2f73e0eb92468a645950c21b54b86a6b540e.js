
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        new F0(a2, a2, a4, a5);
FuzzerInjectionPoint(5);
    } catch(e7) {
FuzzerInjectionPoint(6);
        const v8 = `
FuzzerInjectionPoint(7);
            let v9 = 0;
FuzzerInjectionPoint(8);
            do {
FuzzerInjectionPoint(9);
                v9++;
FuzzerInjectionPoint(10);
            } while (v9 < 23683)
FuzzerInjectionPoint(11);
        `;
FuzzerInjectionPoint(12);
        eval(v8);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);