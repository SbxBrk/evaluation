
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v3 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(3);
const v7 = new BigInt64Array();
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    const v14 = {

        valueOf() {
FuzzerInjectionPoint(7);
            const v10 = this?.__defineGetter__;
FuzzerInjectionPoint(8);
            try { new v10(-268435456, v7); } catch (e) {}
FuzzerInjectionPoint(9);
            try { ("dNd").fontcolor(-1741610950n); } catch (e) {}
FuzzerInjectionPoint(10);
            const t3 = "dNd";
FuzzerInjectionPoint(11);
            t3[2699094064] -= v3;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v14.valueOf(v14, v14, 64, v14, v14);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (let v16 = 0; v16 < 100; v16++) {
FuzzerInjectionPoint(17);
    f8();
FuzzerInjectionPoint(18);
}