
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v10 = {

        valueOf() {
FuzzerInjectionPoint(6);
            const v6 = v3?.__defineGetter__;
FuzzerInjectionPoint(7);
            try { new v6(-268435456, v3); } catch (e) {}
FuzzerInjectionPoint(8);
            try { ("dNd").fontcolor(); } catch (e) {}
FuzzerInjectionPoint(9);
            const t3 = "dNd";
FuzzerInjectionPoint(10);
            t3[2699094064] -= v1;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v10.valueOf(v10, v10);
FuzzerInjectionPoint(14);
    return -268435456;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (let v12 = 0; v12 < 100; v12++) {
FuzzerInjectionPoint(17);
    f4();
FuzzerInjectionPoint(18);
}