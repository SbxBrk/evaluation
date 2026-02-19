
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    const v9 = new Int32Array();
FuzzerInjectionPoint(4);
    v9[2];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4.valueOf = f5;
FuzzerInjectionPoint(7);
const v12 = new BigInt64Array();
FuzzerInjectionPoint(8);
for (let v13 = 0; v13 < 100; v13++) {
FuzzerInjectionPoint(9);
    const v21 = {

        valueOf() {
FuzzerInjectionPoint(11);
            const v17 = v12.__defineGetter__;
FuzzerInjectionPoint(12);
            try { new v17(-268435456); } catch (e) {}
FuzzerInjectionPoint(13);
            let v20;
FuzzerInjectionPoint(14);
            try { v20 = ("dNd").fontcolor(); } catch (e) {}
FuzzerInjectionPoint(15);
            v20[18] = v20;
FuzzerInjectionPoint(16);
            const t5 = "dNd";
FuzzerInjectionPoint(17);
            t5[2699094064] -= v4;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v21.valueOf(v21);
FuzzerInjectionPoint(21);
}