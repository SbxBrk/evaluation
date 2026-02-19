
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [212118.54834592645,2239.5837067869725];

const v1 = [-2.0,0.10223539503761236,-8.643176206362991];

const v2 = [0.057486390833569656,8.79161529844945,1000000000000.0,1.3682078304351192e+307,-1000000000000.0,1.3252766927971605e+308,-1.7976931348623157e+308,1.7456466095220972e+308,0.7433606990401026,-9.16238257115777e+307];

class C3 {

    static {

        function f5(a6, a7, a8) {

            function f10(a11) {

                a7(this, a8, C3, a11);

            }

            this.onmessage = f10;

            this.__proto__ = this;

            const t11 = {};

            t11.f = v0;

            const v14 = {};

            v14.f = v0;

            v14.e = a8;

            const v16 = {

                ...v2,

                valueOf() {

                    return C3;

                },

                ...v1,

            };

            v16.f = v16;

            v16.d = this;

            const v22 = {

                ...a6,

                o(a18, a19) {

                    return this;

                },

                set a(a21) {

                },

            };

            v22.h = v2;

            return f5;

        }

        new Worker(f5, { type: "function" });

    }

}