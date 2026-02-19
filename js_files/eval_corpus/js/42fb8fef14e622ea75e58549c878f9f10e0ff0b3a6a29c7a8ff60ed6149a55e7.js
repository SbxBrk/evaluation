
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        toString(a5, a6) {
FuzzerInjectionPoint(4);
            super[a5] = 8;
FuzzerInjectionPoint(5);
            const v7 = %WasmArray();
FuzzerInjectionPoint(6);
            const t2 = "grow";
FuzzerInjectionPoint(7);
            t2[Symbol] = Symbol;
FuzzerInjectionPoint(8);
        },

        h: "grow",

    };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f0();
FuzzerInjectionPoint(13);
const v11 = [f0,v10,f0];
FuzzerInjectionPoint(14);
[f0,v10,v11,v11,f0];
FuzzerInjectionPoint(15);
for (const v14 of "execution") {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
this.unescape(v11);
FuzzerInjectionPoint(18);
this.console.profileEnd();