
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = ("268435439")?.constructor;
FuzzerInjectionPoint(2);
try { new v4("E"); } catch (e) {}
FuzzerInjectionPoint(3);
const v9 = new WeakSet();
FuzzerInjectionPoint(4);
try { v9.add("match"); } catch (e) {}
FuzzerInjectionPoint(5);
try { Float32Array.of(); } catch (e) {}
FuzzerInjectionPoint(6);
new Float32Array(3);
FuzzerInjectionPoint(7);
const v17 = new Uint32Array(10);
FuzzerInjectionPoint(8);
try { v17.findIndex("execution"); } catch (e) {}
FuzzerInjectionPoint(9);
const v25 = new Float32Array(0);
FuzzerInjectionPoint(10);
const v26 = v25?.constructor;
FuzzerInjectionPoint(11);
try { new v26(10, 10, 0); } catch (e) {}
FuzzerInjectionPoint(12);
const v30 = new BigUint64Array(34);
FuzzerInjectionPoint(13);
7 - 7;
FuzzerInjectionPoint(14);
Uint8ClampedArray.name;
FuzzerInjectionPoint(15);
let v35;
FuzzerInjectionPoint(16);
try { v35 = new Uint8ClampedArray(v30, 0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(17);
v35 ?? v35;
FuzzerInjectionPoint(18);
const v37 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(19);
v37[6];
FuzzerInjectionPoint(20);
function F39(a41) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
class C42 extends F39 {

}
FuzzerInjectionPoint(25);
const v44 = new Float32Array();
FuzzerInjectionPoint(26);
v44.BYTES_PER_ELEMENT = v44;
FuzzerInjectionPoint(27);
Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;
FuzzerInjectionPoint(28);
function f47(a48, a49) {
FuzzerInjectionPoint(29);
    a48 ?? a48;
FuzzerInjectionPoint(30);
    a49 ?? a49;
FuzzerInjectionPoint(31);
    const v53 = {

        get h() {
FuzzerInjectionPoint(33);
            return a49;
FuzzerInjectionPoint(34);
        },

    };

    v53.h = v53;
FuzzerInjectionPoint(37);
    return v53;
FuzzerInjectionPoint(38);
}

f47.length = f47;
FuzzerInjectionPoint(40);
class C54 extends f47 {

    #d = f47;

}
FuzzerInjectionPoint(43);
new C54();
FuzzerInjectionPoint(44);
const v56 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(45);
new Float32Array(F39, ...v56, 4096, C42, ...v44);
FuzzerInjectionPoint(46);
let v58 = -36123;
FuzzerInjectionPoint(47);
const v59 = v58++;
FuzzerInjectionPoint(48);
v59 >>> v59;
FuzzerInjectionPoint(49);
v58 ??= 4096;