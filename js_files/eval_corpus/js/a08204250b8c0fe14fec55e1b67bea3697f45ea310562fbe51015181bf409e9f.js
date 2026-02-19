
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    get f() {
FuzzerInjectionPoint(3);
        new Float32Array(9, 129);
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
new Uint16Array(83);
FuzzerInjectionPoint(7);
const t6 = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(8);
t6[15] = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(9);
function f19() {
FuzzerInjectionPoint(10);
    const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(12);
        const v22 = v20[v21];
FuzzerInjectionPoint(13);
        v22 >> v22;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f19();
FuzzerInjectionPoint(17);
f19();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(19);
[0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(20);
[-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(21);
try {
FuzzerInjectionPoint(22);
const t0 = "seal";
FuzzerInjectionPoint(23);
t0(1024, "seal", this, "seal");
FuzzerInjectionPoint(24);
} catch (e) {}
FuzzerInjectionPoint(25);
const v31 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(26);
v31[9] = v31;
FuzzerInjectionPoint(27);
gc();
FuzzerInjectionPoint(28);
function f35() {
FuzzerInjectionPoint(29);
    const v37 = [];
FuzzerInjectionPoint(30);
    function f38() {
FuzzerInjectionPoint(31);
        return { ...v37 };
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    class C40 {

        static #c;

    }
FuzzerInjectionPoint(36);
    const v41 = [-Infinity,-1.0];
FuzzerInjectionPoint(37);
    f38();
FuzzerInjectionPoint(38);
    f38 > v41;
FuzzerInjectionPoint(39);
    for (let v45 = 0; v45 < 25; v45++) {
FuzzerInjectionPoint(40);
        62303 >= 128n;
FuzzerInjectionPoint(41);
        new Uint16Array();
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    Math.atan([]);
FuzzerInjectionPoint(44);
    return Set;
FuzzerInjectionPoint(45);
}