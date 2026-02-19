
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
[F0];
FuzzerInjectionPoint(8);
[];
FuzzerInjectionPoint(9);
const v9 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(10);
[];
FuzzerInjectionPoint(11);
for (let v14 = 0; v14 < 100; v14++) {
FuzzerInjectionPoint(12);
    const v22 = {

        get d() {
FuzzerInjectionPoint(14);
        },

        valueOf() {
FuzzerInjectionPoint(16);
            try { this.getOwnPropertySymbols(9007199254740991, this, v9); } catch (e) {}
FuzzerInjectionPoint(17);
            let v20 = 10;
FuzzerInjectionPoint(18);
            for (; v20--;) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v22.valueOf(v22, v9, 64, v22);
FuzzerInjectionPoint(23);
}