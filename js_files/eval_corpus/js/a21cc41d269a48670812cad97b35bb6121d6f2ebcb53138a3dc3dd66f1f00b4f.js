
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [-7.055236692561263e+307,1.0];
FuzzerInjectionPoint(5);
const v2 = [-4.953862804525685e+307,-1.7976931348623157e+308,145.1947456358514,-1000000000.0,1000.0,-1000000000.0,2.220446049250313e-16,-335954.95458312705];
FuzzerInjectionPoint(6);
const v6 = {

    get b() {
FuzzerInjectionPoint(8);
        f0(...v2);
FuzzerInjectionPoint(9);
        [v2,...v1,v2];
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v17 = {

    set a(a15) {
FuzzerInjectionPoint(15);
    },

    get a() {
FuzzerInjectionPoint(17);
        return -1736912896;
FuzzerInjectionPoint(18);
    },

};