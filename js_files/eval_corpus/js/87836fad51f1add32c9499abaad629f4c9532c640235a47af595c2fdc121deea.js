
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = [2.2642258250326908,-2.0,613231.0158867377,3.694608545199314,1000000.0,7.371583584297522,-Infinity,7.484617343573545e+307];
FuzzerInjectionPoint(7);
const v5 = [127,-9223372036854775808,-65537,64,2637,9007199254740990];
FuzzerInjectionPoint(8);
const v6 = [-12,-1,-4096,-47421,-2147483649,-2147483649,1073741824,15,-1024];
FuzzerInjectionPoint(9);
const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(10);
const v10 = {

    type: v9,

    [v3]: v3,

    a: v4,

    [v9]: v5,

    [v2]: v6,

};
FuzzerInjectionPoint(17);
const v12 = d8.serializer;
FuzzerInjectionPoint(18);
const t17 = v12.serialize;
FuzzerInjectionPoint(19);
v12.deserialize(t17(v10));