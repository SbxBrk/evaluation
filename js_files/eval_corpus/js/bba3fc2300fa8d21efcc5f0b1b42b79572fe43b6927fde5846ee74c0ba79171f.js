
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i5 = -65535, i6 = 10;

        i6;

        (() => {
FuzzerInjectionPoint(5);
            let v9 = [536870912,4];
FuzzerInjectionPoint(6);
            v9--;
FuzzerInjectionPoint(7);
        })()) {
FuzzerInjectionPoint(8);
        i6 /= -34827;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v14 = [-2.2250738585072014e-308];
FuzzerInjectionPoint(11);
    const v15 = v14.unshift(v14);
FuzzerInjectionPoint(12);
    const v17 = { f: v14 };
FuzzerInjectionPoint(13);
    const v22 = {

        [""]: 1,

        value: v17,

        get f() {
FuzzerInjectionPoint(17);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(18);
            return v15;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    const v23 = { ...v22 };
FuzzerInjectionPoint(22);
    Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(23);
    return -2.2250738585072014e-308;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0(f0);