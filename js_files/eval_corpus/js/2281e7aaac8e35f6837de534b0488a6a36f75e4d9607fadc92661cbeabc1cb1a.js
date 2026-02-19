
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(8);
FuzzerInjectionPoint(2);
242 === 242;
FuzzerInjectionPoint(3);
Int16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(4);
Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(5);
try { (8).some(8); } catch (e) {}
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    (333).reverse();
FuzzerInjectionPoint(8);
    class C16 {

        m(a18, a19) {
FuzzerInjectionPoint(10);
            super[a19] = a19;
FuzzerInjectionPoint(11);
        }

        ["3"] = -5.0;

        #a;

    }
FuzzerInjectionPoint(15);
    return f10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f20() {
FuzzerInjectionPoint(18);
    return f10;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f20.caller = f20;
FuzzerInjectionPoint(21);
Object.defineProperty(f10, "finally", { enumerable: true, get: f20 });
FuzzerInjectionPoint(22);
const v26 = Array(122);
FuzzerInjectionPoint(23);
try { new Uint8ClampedArray(Int16Array, -5.0, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(24);
try { Uint8ClampedArray.apply(true); } catch (e) {}
FuzzerInjectionPoint(25);
function f32(a33) {
FuzzerInjectionPoint(26);
    ("undefined").trimLeft();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v35 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(29);
const v36 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(30);
const v37 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(31);
function f39(a40, a41) {
FuzzerInjectionPoint(32);
    Object.defineProperty(a40, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(33);
    const v43 = {

        3: v36,

        [v26]: v35,

        __proto__: v26,

        maxByteLength: 242,

        ...v2,

        valueOf() {
FuzzerInjectionPoint(40);
        },

        ...v37,

    };
FuzzerInjectionPoint(43);
    return v43;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f39(v37);
FuzzerInjectionPoint(46);
const v45 = f39(v26);
FuzzerInjectionPoint(47);
try { v45.reverse(); } catch (e) {}