
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
function F3(a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.c = true;
FuzzerInjectionPoint(5);
    this.a = v2;
FuzzerInjectionPoint(6);
    this.g = true;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = new F3(true);
FuzzerInjectionPoint(9);
v6.b = v6;
FuzzerInjectionPoint(10);
const v7 = new F3(v6);
FuzzerInjectionPoint(11);
v7.a;
FuzzerInjectionPoint(12);
const v9 = new F3(v6);
FuzzerInjectionPoint(13);
[v9,v6,v2,[[v7],v7,v6]];
FuzzerInjectionPoint(14);
function f13() {
FuzzerInjectionPoint(15);
    return true;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
-2097324801 + -2097324801;
FuzzerInjectionPoint(18);
Uint8ClampedArray.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(19);
function F21(a23, a24, a25, a26) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function F27() {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    try { this.hasOwnProperty(F21); } catch (e) {}
FuzzerInjectionPoint(25);
    this.d = 536870887;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v31 = new F27();
FuzzerInjectionPoint(28);
const v32 = v31?.hasOwnProperty;
FuzzerInjectionPoint(29);
try { new v32(v7); } catch (e) {}
FuzzerInjectionPoint(30);
new F27();
FuzzerInjectionPoint(31);
new F27();
FuzzerInjectionPoint(32);
[-905428.1472573689,0.20343782995945392];
FuzzerInjectionPoint(33);
[-2.0,1000000000000.0,0.02538788493497557,123.87225018143067];
FuzzerInjectionPoint(34);
[99680.12589766202,-1.7505997622197777e+308,-1000000000000.0,-1.4960493827641246e+308,-4.0,432.6638422606886,-1.7976931348623157e+308,0.41552502043884865];
FuzzerInjectionPoint(35);
function f39() {
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { f39(); } catch (e) {}
FuzzerInjectionPoint(38);
function f41(a42) {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
class C44 {

    constructor(a46, a47, a48, a49) {
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
Uint32Array.d = Uint32Array;
FuzzerInjectionPoint(45);
new Uint32Array(3127);
FuzzerInjectionPoint(46);
const v54 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(47);
BigInt64Array.g = BigInt64Array;
FuzzerInjectionPoint(48);
function f57() {
FuzzerInjectionPoint(49);
    const v60 = {

        valueOf() {
FuzzerInjectionPoint(51);
            const t0 = "dNd";
FuzzerInjectionPoint(52);
            t0[2699094064] -= v54;
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
let v61 = 16;
FuzzerInjectionPoint(57);
v61--;
FuzzerInjectionPoint(58);
-1.0437230635539939e+308 - -1.0437230635539939e+308;
FuzzerInjectionPoint(59);
-1.0437230635539939e+308 - -1.0437230635539939e+308;
FuzzerInjectionPoint(60);
let v67 = 1.0;
FuzzerInjectionPoint(61);
v67--;
FuzzerInjectionPoint(62);
[2147483648,-227290375,8];
FuzzerInjectionPoint(63);
const v70 = [9880,-2147483649,9007199254740992,-1902007260,1162018240,-1723982914,-10468,13,2,-9223372036854775808];
FuzzerInjectionPoint(64);
function F71(a73, a74) {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
    this[Symbol.toStringTag] = a73;
FuzzerInjectionPoint(67);
    function f77(a78) {
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    f77.h = a73;
FuzzerInjectionPoint(70);
    class C79 extends f77 {

    }
FuzzerInjectionPoint(72);
    C79.h = a74;
FuzzerInjectionPoint(73);
    +this;
FuzzerInjectionPoint(74);
    v70[10] **= 3127;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
this.e = this;
FuzzerInjectionPoint(77);
const v82 = this.console;
FuzzerInjectionPoint(78);
try { v82.profileEnd(); } catch (e) {}
FuzzerInjectionPoint(79);
try { v82.profile(v82); } catch (e) {}