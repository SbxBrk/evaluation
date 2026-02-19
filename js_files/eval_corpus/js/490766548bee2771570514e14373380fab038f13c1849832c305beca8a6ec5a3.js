
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        toString(a2) {
FuzzerInjectionPoint(4);
            let v1 = this;
FuzzerInjectionPoint(5);
            const v5 = {

                valueOf() {
FuzzerInjectionPoint(7);
                    v1 += this;
FuzzerInjectionPoint(8);
                    const v4 = %WasmArray();
FuzzerInjectionPoint(9);
                    return v4;
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
            return v5;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v7 = f0();
FuzzerInjectionPoint(18);
const v8 = f0();
FuzzerInjectionPoint(19);
const v9 = f0();
FuzzerInjectionPoint(20);
function F10(a12, a13) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v14 = new F10(v8, v7);
FuzzerInjectionPoint(24);
const v15 = new F10(v8, v9);
FuzzerInjectionPoint(25);
new F10(v8, v9);
FuzzerInjectionPoint(26);
const v17 = [v15];
FuzzerInjectionPoint(27);
const v18 = [v9,v9,v9,v9,v9];
FuzzerInjectionPoint(28);
v18[0] = v18;
FuzzerInjectionPoint(29);
class C21 {

    static #d = -2;

    static get b() {
FuzzerInjectionPoint(32);
    }

}
FuzzerInjectionPoint(34);
const v23 = new C21();
FuzzerInjectionPoint(35);
try { v23.constructor(v7, v23, f0, 780.3924987268579, v17); } catch (e) {}
FuzzerInjectionPoint(36);
const v25 = new C21();
FuzzerInjectionPoint(37);
const v26 = v25.constructor;
FuzzerInjectionPoint(38);
try { v26(v26, -2); } catch (e) {}
FuzzerInjectionPoint(39);
const v28 = new C21();
FuzzerInjectionPoint(40);
const v29 = v28.constructor;
FuzzerInjectionPoint(41);
let v30;
FuzzerInjectionPoint(42);
try { v30 = v29(); } catch (e) {}
FuzzerInjectionPoint(43);
let v31;
FuzzerInjectionPoint(44);
try { v31 = v28.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(45);
v31 && v31;
FuzzerInjectionPoint(46);
let v33;
FuzzerInjectionPoint(47);
try { v33 = v28.valueOf(); } catch (e) {}
FuzzerInjectionPoint(48);
const v34 = v33.constructor;
FuzzerInjectionPoint(49);
const v36 = {

    get b() {
FuzzerInjectionPoint(51);
        return this;
FuzzerInjectionPoint(52);
    },

};
FuzzerInjectionPoint(54);
try { v34(v30, v34, -2, v14, C21); } catch (e) {}
FuzzerInjectionPoint(55);
[4294967296,255,-11547194,-2041099974];
FuzzerInjectionPoint(56);
const v39 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(57);
try { v39.reduceRight(780.3924987268579); } catch (e) {}
FuzzerInjectionPoint(58);
class C41 extends C21 {

}
FuzzerInjectionPoint(60);
C41.prototype = C41;
FuzzerInjectionPoint(61);
function F42(a44, a45) {
FuzzerInjectionPoint(62);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
const v47 = Symbol.iterator;
FuzzerInjectionPoint(65);
const v49 = {

    [v47]() {
FuzzerInjectionPoint(67);
    },

};
FuzzerInjectionPoint(69);
-4294967297 ^ -4294967297;
FuzzerInjectionPoint(70);
const v52 = -4294967297 - -4294967297;
FuzzerInjectionPoint(71);
const v53 = [25981,4294967295,6,-7711,-2147483649,4];
FuzzerInjectionPoint(72);
let v54 = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(73);
const v55 = [16,-15,268435441,-10,0];
FuzzerInjectionPoint(74);
try { v55.some(v52); } catch (e) {}
FuzzerInjectionPoint(75);
function F57(a59, a60) {
FuzzerInjectionPoint(76);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(77);
    this.__lookupSetter__.bind(v17);
FuzzerInjectionPoint(78);
    ~(a60 >>> a60);
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
const v65 = F57.bind;
FuzzerInjectionPoint(81);
try { new v65(v33); } catch (e) {}
FuzzerInjectionPoint(82);
let v67 = new F57(v53);
FuzzerInjectionPoint(83);
({"length":v54,...v67} = v55);
FuzzerInjectionPoint(84);
class C68 extends F57 {

}