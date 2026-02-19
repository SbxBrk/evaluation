
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-609637592,-4294967295,-10,-60176939,-536870912,9223372036854775807,-2147483649,4];
FuzzerInjectionPoint(2);
const v1 = v0[1];
FuzzerInjectionPoint(3);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.collation = v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = new F2(v0, v1, v0, v1);
FuzzerInjectionPoint(8);
const v13 = {

    ["buffer"](a11) {
FuzzerInjectionPoint(10);
        a11.localeCompare(v8, v8, v8);
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
try { v13.buffer("buffer"); } catch (e) {}