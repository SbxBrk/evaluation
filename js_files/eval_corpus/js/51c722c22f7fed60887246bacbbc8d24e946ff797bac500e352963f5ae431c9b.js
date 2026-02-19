
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-1024,14,-2147483649,-4294967297,2,-7,-56531,-15,-14,-9007199254740992];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v3 = f1();
FuzzerInjectionPoint(6);
const v4 = [-865879.4747004735];
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    new Date();
FuzzerInjectionPoint(9);
    const v10 = new Uint16Array();
FuzzerInjectionPoint(10);
    v10.buffer;
FuzzerInjectionPoint(11);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    new BigInt64Array();
FuzzerInjectionPoint(13);
    v0--;
FuzzerInjectionPoint(14);
    function f16(a17) {
FuzzerInjectionPoint(15);
        return f16;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f16();
FuzzerInjectionPoint(18);
    f16();
FuzzerInjectionPoint(19);
    v12.at();
FuzzerInjectionPoint(20);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(21);
        v12[v21];
FuzzerInjectionPoint(22);
        function f23() {
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        v3--;
FuzzerInjectionPoint(25);
        [v21];
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f27(a28) {
FuzzerInjectionPoint(28);
        const v32 = {

            a: -128,

            a: -163530867,

            ...v4,

            get f() {
FuzzerInjectionPoint(33);
            },

            set asyncDispose(a31) {
FuzzerInjectionPoint(35);
                super[a31] = this;
FuzzerInjectionPoint(36);
            },

        };
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    f27();
FuzzerInjectionPoint(40);
    new Uint8ClampedArray(1);
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f5();
FuzzerInjectionPoint(43);
f5();
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(45);
f5();