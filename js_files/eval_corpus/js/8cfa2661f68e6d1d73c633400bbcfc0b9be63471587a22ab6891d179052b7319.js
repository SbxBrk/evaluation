
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000000.0,1.2699199795056242e+308,0.6916026559057089,-9.178732861002017e+306,-9.19180071011432e+307,Infinity,0.049994780683601414,-1000000000.0,-1.3710824872895762e+308];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v0, ..."-1073741824" };
FuzzerInjectionPoint(3);
const v4 = new Uint8Array();
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
    v4[v2] = v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);