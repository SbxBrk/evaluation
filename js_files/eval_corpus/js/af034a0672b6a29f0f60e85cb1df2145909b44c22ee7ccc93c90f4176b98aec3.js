
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array();
FuzzerInjectionPoint(3);
const v8 = v7.constructor;
FuzzerInjectionPoint(4);
try { new v8(v2); } catch (e) {}
FuzzerInjectionPoint(5);
const v10 = [v2];
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    const v14 = {

        valueOf() {
FuzzerInjectionPoint(9);
            const t0 = "dNd";
FuzzerInjectionPoint(10);
            t0[2699094064] -= v10;
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v14.valueOf(v14, v14, 64, v14, v14);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { f11.__defineSetter__(v8); } catch (e) {}
FuzzerInjectionPoint(17);
for (let v17 = 0; v17 < 100; v17++) {
FuzzerInjectionPoint(18);
    f11();
FuzzerInjectionPoint(19);
}