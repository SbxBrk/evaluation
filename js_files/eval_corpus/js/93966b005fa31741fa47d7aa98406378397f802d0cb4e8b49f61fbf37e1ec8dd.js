
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v11 = {

        ...a3,

        get f() {
FuzzerInjectionPoint(5);
            const v6 = this.__lookupGetter__;
FuzzerInjectionPoint(6);
            try { new v6(); } catch (e) {}
FuzzerInjectionPoint(7);
            let v9;
FuzzerInjectionPoint(8);
            try { v9 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
            v9 ?? v9;
FuzzerInjectionPoint(10);
            return a4;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(-15n, f1());