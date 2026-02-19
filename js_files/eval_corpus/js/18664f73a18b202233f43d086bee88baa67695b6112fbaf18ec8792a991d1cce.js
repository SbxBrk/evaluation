
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a5) {
FuzzerInjectionPoint(4);
            let v6;
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
            const t0 = "string";
FuzzerInjectionPoint(7);
            v6 = t0("-128", "-128", "string");
FuzzerInjectionPoint(8);
            } catch (e) {}
FuzzerInjectionPoint(9);
            v6[a5] = this;
FuzzerInjectionPoint(10);
            typeof this;
FuzzerInjectionPoint(11);
            return a5;
FuzzerInjectionPoint(12);
        },

        d: "-128",

        c: a3,

    };
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
function f12() {
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
try {
FuzzerInjectionPoint(24);
    eval("sign");
FuzzerInjectionPoint(25);
} catch(e18) {
FuzzerInjectionPoint(26);
    let v19 = e18.stack;
FuzzerInjectionPoint(27);
    Date.parse(v19 += "z0");
FuzzerInjectionPoint(28);
}