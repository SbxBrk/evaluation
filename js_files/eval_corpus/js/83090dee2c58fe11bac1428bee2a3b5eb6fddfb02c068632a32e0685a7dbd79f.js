
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 536870887;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
let v6 = -2.0;
FuzzerInjectionPoint(9);
v6--;
FuzzerInjectionPoint(10);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(11);
const v9 = [-865879.4747004735];
FuzzerInjectionPoint(12);
function f12(a13) {
FuzzerInjectionPoint(13);
    const v21 = {

        a: -128,

        a: -163530867,

        ...v9,

        get f() {
FuzzerInjectionPoint(18);
        },

        set asyncDispose(a16) {
FuzzerInjectionPoint(20);
            try {
FuzzerInjectionPoint(21);
                new SharedArrayBuffer(-2);
FuzzerInjectionPoint(22);
            } catch(e20) {
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            super[a16] = this;
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f12();
FuzzerInjectionPoint(29);
let v25 = 768569.7528892837;
FuzzerInjectionPoint(30);
v25++;
FuzzerInjectionPoint(31);
const v27 = [v25,v3,v6,v25,6.364017874506985];
FuzzerInjectionPoint(32);
let v28;
FuzzerInjectionPoint(33);
try { v28 = v27.shift(); } catch (e) {}
FuzzerInjectionPoint(34);
const v29 = [v27,4.0,v5,v3,v5];
FuzzerInjectionPoint(35);
v29[4];
FuzzerInjectionPoint(36);
const v31 = [v5,v6,v29,v5];
FuzzerInjectionPoint(37);
try { v31.slice(v31, v3); } catch (e) {}
FuzzerInjectionPoint(38);
function f34() {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
function f35() {
FuzzerInjectionPoint(41);
    return f34;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
try {
FuzzerInjectionPoint(44);
    new f35();
FuzzerInjectionPoint(45);
} catch(e37) {
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
1000000000.0 + 1000000000.0;
FuzzerInjectionPoint(48);
let v39 = 9;
FuzzerInjectionPoint(49);
new Float64Array(v39);
FuzzerInjectionPoint(50);
128 - 128;
FuzzerInjectionPoint(51);
const v45 = new BigUint64Array(128);
FuzzerInjectionPoint(52);
let v46 = 459;
FuzzerInjectionPoint(53);
v46 % v46;
FuzzerInjectionPoint(54);
v39 <<= 6232;
FuzzerInjectionPoint(55);
v46++;
FuzzerInjectionPoint(56);
class C52 {

}
FuzzerInjectionPoint(58);
try { C52.keyFor(8, v39, Array, v39, v45, v28); } catch (e) {}