
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33223,536870887,-9007199254740992,-1819242033,-135860958,9223372036854775807,-1,-941234646,-1073741824,-32732];
FuzzerInjectionPoint(2);
[4,-4,1073741825,268435439,-14,-31145];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        let v4 = v3++;
FuzzerInjectionPoint(6);
        v4--;
FuzzerInjectionPoint(7);
        v4 * v4;
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = {};
FuzzerInjectionPoint(12);
function F8(a10, a11) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    class C12 {

        p(a14, a15) {
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    new C12();
FuzzerInjectionPoint(19);
    this.h = a10;
FuzzerInjectionPoint(20);
    this.b = a10;
FuzzerInjectionPoint(21);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

        0x00,

    ])));
FuzzerInjectionPoint(28);
    v18.wt0 = v18;
FuzzerInjectionPoint(29);
    v18.length;
FuzzerInjectionPoint(30);
    this.a = a11;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
try { BigUint64Array.entries(); } catch (e) {}
FuzzerInjectionPoint(33);
try { Uint8ClampedArray.join(); } catch (e) {}
FuzzerInjectionPoint(34);
BigUint64Array[Uint8ClampedArray];
FuzzerInjectionPoint(35);
F8.b = F8;
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(37);
constructor.length = constructor;
FuzzerInjectionPoint(38);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(39);
    arguments[1] = 28426;
FuzzerInjectionPoint(40);
    arguments[1] = arguments;
FuzzerInjectionPoint(41);
    return f28;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v34 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(50);
v0.h = v0;
FuzzerInjectionPoint(51);
[];
FuzzerInjectionPoint(52);
async function* f38(a39, a40, a41) {
FuzzerInjectionPoint(53);
    yield* a41;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
function f42() {
FuzzerInjectionPoint(56);
    return BigUint64Array;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { new f42(); } catch (e) {}
FuzzerInjectionPoint(59);
f42 ?? f42;
FuzzerInjectionPoint(60);
f42 ?? f42;
FuzzerInjectionPoint(61);
f38();
FuzzerInjectionPoint(62);
f38(f38).constructor;
FuzzerInjectionPoint(63);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(64);
f38();