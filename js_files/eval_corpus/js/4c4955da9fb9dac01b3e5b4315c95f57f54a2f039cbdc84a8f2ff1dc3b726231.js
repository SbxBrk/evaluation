
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v6 = {

        toString(a4, a5) {
FuzzerInjectionPoint(4);
            return Uint8Array;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f8(a9) {
FuzzerInjectionPoint(11);
        Symbol.initial = v6;
FuzzerInjectionPoint(12);
        let v11 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(13);
        const v12 = v11.constructor;
FuzzerInjectionPoint(14);
        try { new v12(Symbol); } catch (e) {}
FuzzerInjectionPoint(15);
        return v11;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(v6, 65536, { enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(18);
    v6[65536] = v6;
FuzzerInjectionPoint(19);
    return v6;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();