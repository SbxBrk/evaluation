
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v10 = {

        get f() {
FuzzerInjectionPoint(4);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(5);
            return a2;
FuzzerInjectionPoint(6);
        },

        get a() {
FuzzerInjectionPoint(8);
            let [v8,v9] = a3;
FuzzerInjectionPoint(9);
            return a3;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1(-1, -1).f;