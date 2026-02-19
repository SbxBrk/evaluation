
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.579249423902967e+307,-5.969723188780279,-4.0,-0.0,0.17810724962504243,-1.7976931348623157e+308,-155595.8417670211,-1.02206079680708e+308];
FuzzerInjectionPoint(2);
const v1 = [-729557.0297895672,-1000000000000.0,837934.4348974978,-2.220446049250313e-16,-349.55938328545597,1000000.0,81.48602524319722];
FuzzerInjectionPoint(3);
const v2 = [-1e-15,-1000000000.0,-4.0];
FuzzerInjectionPoint(4);
const v3 = [0.4411331535851928];
FuzzerInjectionPoint(5);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v9 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v9(v0, a6, a6); } catch (e) {}
FuzzerInjectionPoint(9);
    a6[0] = a6;
FuzzerInjectionPoint(10);
    a8[1];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F4(v1, v0, v2);
FuzzerInjectionPoint(13);
new F4(v0, v1, v3);
FuzzerInjectionPoint(14);