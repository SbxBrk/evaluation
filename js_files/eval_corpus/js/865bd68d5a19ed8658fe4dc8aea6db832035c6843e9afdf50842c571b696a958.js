
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = `
FuzzerInjectionPoint(4);
        for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
                let v6 = 10;
FuzzerInjectionPoint(6);
                v6--;
FuzzerInjectionPoint(7);
                return [0, v6];
FuzzerInjectionPoint(8);
            })();
FuzzerInjectionPoint(9);
            i8;
FuzzerInjectionPoint(10);
            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    `;
FuzzerInjectionPoint(13);
    const v14 = v4.toUpperCase();
FuzzerInjectionPoint(14);
    try { eval(v14); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);