
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(255);
FuzzerInjectionPoint(2);
const v4 = 3671 >= 3671;
FuzzerInjectionPoint(3);
!v4;
FuzzerInjectionPoint(4);
v4 || v4;
FuzzerInjectionPoint(5);
let v8;
FuzzerInjectionPoint(6);
try { v8 = new BigInt64Array(BigInt64Array, v2, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(7);
BigInt64Array.e = v8;
FuzzerInjectionPoint(8);
new BigInt64Array(3671);
FuzzerInjectionPoint(9);
const v11 = 2 & 2;
FuzzerInjectionPoint(10);
v11 & v11;
FuzzerInjectionPoint(11);
const v14 = new Uint8ClampedArray(2);
FuzzerInjectionPoint(12);
try { v14.slice(Uint8ClampedArray, v2); } catch (e) {}
FuzzerInjectionPoint(13);
v14[1];
FuzzerInjectionPoint(14);
function f17(a18, a19, a20, a21) {
FuzzerInjectionPoint(15);
    a18 | a18;
FuzzerInjectionPoint(16);
    a19 == a19;
FuzzerInjectionPoint(17);
    a21 - a21;
FuzzerInjectionPoint(18);
    -v11;
FuzzerInjectionPoint(19);
    a21 - a21;
FuzzerInjectionPoint(20);
    a18 != a18;
FuzzerInjectionPoint(21);
    a19 + a19;
FuzzerInjectionPoint(22);
    const v34 = {

        [2](a30, a31) {
FuzzerInjectionPoint(24);
            const v32 = this[15];
FuzzerInjectionPoint(25);
            try { v2.toSorted(v32); } catch (e) {}
FuzzerInjectionPoint(26);
            return a18;
FuzzerInjectionPoint(27);
        },

        15: v14,

        ...v2,

        __proto__: a18,

        g: Uint8ClampedArray,

        d: a21,

    };
FuzzerInjectionPoint(34);
    return v34;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v35 = f17(3671, 255, 255, 2);
FuzzerInjectionPoint(37);
v35[155] = v35;
FuzzerInjectionPoint(38);
v35[18] = v35;
FuzzerInjectionPoint(39);
const v36 = f17(f17, v11, 2, 255);
FuzzerInjectionPoint(40);
const v37 = f17(Uint8ClampedArray, 3671, 255, 2);
FuzzerInjectionPoint(41);
try { v37.call(v37); } catch (e) {}
FuzzerInjectionPoint(42);
v37.e = v36;
FuzzerInjectionPoint(43);
let v41;
FuzzerInjectionPoint(44);
try { v41 = new BigUint64Array(v14, v14, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(45);
v41 ?? v41;
FuzzerInjectionPoint(46);
const v43 = new BigUint64Array(64);
FuzzerInjectionPoint(47);
v43[30];
FuzzerInjectionPoint(48);
const v46 = this?.URIError;
FuzzerInjectionPoint(49);
let v47;
FuzzerInjectionPoint(50);
try { v47 = new v46(v2); } catch (e) {}
FuzzerInjectionPoint(51);
try { v47.toString(); } catch (e) {}
FuzzerInjectionPoint(52);
const v49 = this.console;
FuzzerInjectionPoint(53);
let v50;
FuzzerInjectionPoint(54);
try { v50 = v49.dir(); } catch (e) {}
FuzzerInjectionPoint(55);
v50 ?? v50;
FuzzerInjectionPoint(56);
const v52 = v49.time(this);
FuzzerInjectionPoint(57);
const v53 = v52 ?? v52;
FuzzerInjectionPoint(58);
v53 ?? v53;