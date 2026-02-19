
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [585626.4308910563,1000000000000.0];
FuzzerInjectionPoint(2);
const v4 = [v3,v3,-1000.0,v3,585626.4308910563];
FuzzerInjectionPoint(3);
const v5 = [1000000000000.0,v3,v4,585626.4308910563];
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v11 = {

        get g() {
FuzzerInjectionPoint(7);
            super.g = 585626.4308910563;
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return a9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6.length;
FuzzerInjectionPoint(14);
const v13 = f6(585626.4308910563, v5, v3);
FuzzerInjectionPoint(15);
f6(585626.4308910563, v4, v5);
FuzzerInjectionPoint(16);
const v15 = f6(585626.4308910563, v4, v3);
FuzzerInjectionPoint(17);
try { v15.valueOf(); } catch (e) {}
FuzzerInjectionPoint(18);
const t17 = "Mkj9";
FuzzerInjectionPoint(19);
t17[1] = "Mkj9";
FuzzerInjectionPoint(20);
function F18() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v20 = new F18();
FuzzerInjectionPoint(24);
new F18();
FuzzerInjectionPoint(25);
let v22 = new F18();
FuzzerInjectionPoint(26);
const v23 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(27);
v23.dotAll = v23;
FuzzerInjectionPoint(28);
const v24 = /((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(29);
const v25 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(30);
const v26 = /[[\0]]/mvs;
FuzzerInjectionPoint(31);
try { v26(v24); } catch (e) {}
FuzzerInjectionPoint(32);
new Uint32Array(3127, v20);
FuzzerInjectionPoint(33);
const v31 = new Uint32Array("Mkj9");
FuzzerInjectionPoint(34);
function f33(a34, a35, a36, a37) {
FuzzerInjectionPoint(35);
    return a34;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const t36 = v31.constructor;
FuzzerInjectionPoint(38);
new t36(v25, v13);
FuzzerInjectionPoint(39);
[f33,v22,...BigInt64Array] = v31;