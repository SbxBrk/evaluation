
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v17 = {

        valueOf() {
FuzzerInjectionPoint(6);
            const v8 = async (a9, a10, a11) => {
FuzzerInjectionPoint(7);
                await v2;
FuzzerInjectionPoint(8);
            };
FuzzerInjectionPoint(9);
            const v13 = this?.__defineGetter__;
FuzzerInjectionPoint(10);
            try { new v13(-268435456, v5); } catch (e) {}
FuzzerInjectionPoint(11);
            try { ("dNd").fontcolor(-1741610950n); } catch (e) {}
FuzzerInjectionPoint(12);
            const t6 = "dNd";
FuzzerInjectionPoint(13);
            t6[2699094064] -= v2;
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    v17.valueOf(v17, v17, 64);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
for (let v19 = 0; v19 < 100; v19++) {
FuzzerInjectionPoint(20);
    f6();
FuzzerInjectionPoint(21);
}