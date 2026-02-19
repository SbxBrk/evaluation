
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
new BigInt64Array();
FuzzerInjectionPoint(3);
for (let v19 = 0; v19 < 100; v19++) {
FuzzerInjectionPoint(4);
    const v30 = {

        valueOf() {
FuzzerInjectionPoint(6);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(7);
            const t1 = "dNd";
FuzzerInjectionPoint(8);
            t1[2699094064] -= v16;
FuzzerInjectionPoint(9);
            const v28 = new Uint8Array();
FuzzerInjectionPoint(10);
            for (const v29 in v28) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return Uint8Array;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v30.valueOf();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function F32(a34, a35) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}