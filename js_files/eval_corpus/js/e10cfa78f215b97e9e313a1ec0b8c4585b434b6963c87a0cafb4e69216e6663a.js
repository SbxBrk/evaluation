
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F2();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = [65536,536870889,-51455,-30881,-9007199254740992,2];
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    const v16 = {

        valueOf() {
FuzzerInjectionPoint(11);
            try { this(42280); } catch (e) {}
FuzzerInjectionPoint(12);
            const t1 = "dNd";
FuzzerInjectionPoint(13);
            t1[0] <<= v10;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v16.valueOf(v16);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
for (let v18 = 0; v18 < 100; v18++) {
FuzzerInjectionPoint(19);
    f12();
FuzzerInjectionPoint(20);
}