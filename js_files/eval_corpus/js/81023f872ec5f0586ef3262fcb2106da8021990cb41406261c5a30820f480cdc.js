
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-503108355];

[127];
FuzzerInjectionPoint(3);
new Uint32Array();

new Uint16Array(83);
FuzzerInjectionPoint(5);
new BigInt64Array(0);

const t5 = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(7);
t5[15] = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(8);
function f20() {
FuzzerInjectionPoint(9);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(11);
        const v23 = v21[v22];
FuzzerInjectionPoint(12);
        v23 >> v23;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return Float32Array;
FuzzerInjectionPoint(15);
}

f20();

f20();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(19);
f20();
FuzzerInjectionPoint(20);
[0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(21);
[-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(22);
try {
FuzzerInjectionPoint(23);
const t0 = "seal";
FuzzerInjectionPoint(24);
t0(1024, "seal", this, "seal");
FuzzerInjectionPoint(25);
} catch (e) {}
FuzzerInjectionPoint(26);
const v33 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(27);
v33[9] = v33;
FuzzerInjectionPoint(28);
gc();
FuzzerInjectionPoint(29);
function f37() {
FuzzerInjectionPoint(30);
    const v39 = [];
FuzzerInjectionPoint(31);
    function f40() {
FuzzerInjectionPoint(32);
        const v45 = {

            ...v39,

            valueOf() {
FuzzerInjectionPoint(35);
                const t0 = "dNd";
FuzzerInjectionPoint(36);
                t0[2699094064] -= v39;
FuzzerInjectionPoint(37);
                return "268435439";
FuzzerInjectionPoint(38);
            },

        };
FuzzerInjectionPoint(40);
        return v45;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v46 = f40();

    class C47 {

        static #c;

    }
FuzzerInjectionPoint(46);
    const v48 = [-Infinity,-1.0];
FuzzerInjectionPoint(47);
    for (let v49 = 0; v49 < 100; v49++) {
FuzzerInjectionPoint(48);
        f40();

    }
FuzzerInjectionPoint(50);
    v46 > v48;
FuzzerInjectionPoint(51);
    for (let v53 = 0; v53 < 32; v53++) {
FuzzerInjectionPoint(52);
    }

    return Set;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f37();
FuzzerInjectionPoint(56);
f37();