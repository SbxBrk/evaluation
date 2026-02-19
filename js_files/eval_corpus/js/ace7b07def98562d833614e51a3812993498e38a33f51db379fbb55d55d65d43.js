
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = new Int32Array(256);
FuzzerInjectionPoint(2);
try { v8.slice(Int32Array, -1341315896); } catch (e) {}
FuzzerInjectionPoint(3);
let v10 = 0;
FuzzerInjectionPoint(4);
while (v10 < 6) {
FuzzerInjectionPoint(5);
    v8.valueOf = -1341315896;
FuzzerInjectionPoint(6);
    [-1,256,"I","number","number"];
FuzzerInjectionPoint(7);
    [["A1ocm",v10],Int32Array,-1];
FuzzerInjectionPoint(8);
    v10++;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { ("AP").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(11);